import {items,outfits} from './data.js';
export const KEY='going-nowhere-v1';
const limit=1e9;
const integer=n=>Number.isSafeInteger(n)&&n>=0&&n<=limit;
export function fresh(){return {version:1,balance:0,inventory:{magnet:0,boost:0,chance:0,slow:0},owned:['default'],outfit:'default',equipped:'magnet',stats:{distance:0,best:0,runs:0,collected:0,spent:0,avoided:0,used:0},biomes:['City'],visits:0,settings:{music:.25,ambience:.2,sfx:.4,reduced:false,shake:false}}}
export function validate(raw){
 const s=fresh();if(!raw||raw.version!==1)return s;
 for(const k of ['balance','visits'])if(integer(raw[k]))s[k]=raw[k];
 for(const k in s.stats)if(integer(raw.stats?.[k]))s.stats[k]=raw.stats[k];
 for(const k in items)if(integer(raw.inventory?.[k]))s.inventory[k]=raw.inventory[k];
 s.owned=[...new Set(['default',...(Array.isArray(raw.owned)?raw.owned.filter(k=>typeof k==='string'&&Object.hasOwn(outfits,k)):[])])];
 if(s.owned.includes(raw.outfit))s.outfit=raw.outfit;
 if(Object.hasOwn(items,raw.equipped))s.equipped=raw.equipped;
 for(const k in s.settings){const v=raw.settings?.[k];if(typeof s.settings[k]==='boolean'?typeof v==='boolean':typeof v==='number'&&v>=0&&v<=1)s.settings[k]=v}
 s.biomes=['City',...(Array.isArray(raw.biomes)&&raw.biomes.includes('Underground')?['Underground']:[])];return s;
}
export function load(storage){try{return validate(JSON.parse(storage.getItem(KEY)))}catch{return fresh()}}
export class Economy{
 constructor(save,persist=()=>{}){this.s=save;this.persist=persist;this.settled=new Set()}
 buy(id,cosmetic=false){const catalog=cosmetic?outfits:items;const item=Object.hasOwn(catalog,id)?catalog[id]:null;if(!item||this.s.balance<item.price||(cosmetic&&this.s.owned.includes(id)))return false;
 this.s.balance-=item.price;this.s.stats.spent+=item.price;if(cosmetic)this.s.owned.push(id);else this.s.inventory[id]++;this.persist();return true}
 consume(id){if(!Object.hasOwn(items,id)||this.s.inventory[id]<1)return false;this.s.inventory[id]--;this.s.stats.used++;this.persist();return true}
 bank(run){if(this.settled.has(run.id)||!integer(run.coins)||!integer(Math.floor(run.distance))||!integer(run.avoided)||this.s.balance+run.coins>limit)return false;
 this.settled.add(run.id);if(this.settled.size>100)this.settled.delete(this.settled.values().next().value);
 this.s.balance+=run.coins;this.s.stats.collected+=run.coins;this.s.stats.runs++;this.s.stats.distance+=Math.floor(run.distance);this.s.stats.best=Math.max(this.s.stats.best,Math.floor(run.distance));this.s.stats.avoided+=run.avoided;this.persist();return true}
 flip(wager,choice,random=()=>crypto.getRandomValues(new Uint32Array(1))[0]%2){if(!integer(wager)||wager<1||wager>this.s.balance||this.s.balance+wager>limit||!['heads','tails'].includes(choice))return null;
 const side=random()===0?'heads':'tails';this.s.balance+=side===choice?wager:-wager;this.persist();return side}
}
