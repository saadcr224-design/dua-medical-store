export const sellingUnits=['Tablet','Capsule','Packet','Strip','Box','Bottle','Tube','Sachet','Vial','Ampoule','Drop','Syrup','Surgical','Injection','Infusion','Drip Set','Spray','Blade','Jar','Machine','Unit'];
// These are packaging hints from explicit text, not a medicine knowledge database.
export function detectMedicineDetails(text:string){
 const patterns:[RegExp,string,string][]=[[/\b(?:syrup|syp\.?|suspension|oral solution)\b/i,'Syrup / liquid','Syrup'],[/\b(?:eye drops?|ear drops?|drops?)\b/i,'Drops','Drop'],[/\b(?:drip sets?|i\.?v\.? sets?|infusion sets?)\b/i,'Drip set','Drip Set'],[/\b(?:infusions?|i\.?v\.? fluids?|drips?)\b/i,'Infusion','Infusion'],[/\b(?:injections?|inj\.?)\b/i,'Injection','Injection'],[/\b(?:sprays?|inhalers?)\b/i,'Spray','Spray'],[/\b(?:blades?)\b/i,'Blade','Blade'],[/\b(?:surgical|gloves?|bandages?|syringes?|cannulas?|gauze|catheters?|cotton)\b/i,'Surgical item','Surgical'],[/\b(?:tablets?|tabs?\.?)\b/i,'Tablet','Tablet'],[/\b(?:capsules?|caps?\.?)\b/i,'Capsule','Capsule'],[/\b(?:cream|ointment|gel)\b/i,'Cream / ointment / gel','Tube'],[/\b(?:sachets?)\b/i,'Sachet','Sachet'],[/\b(?:ampoules?|ampules?)\b/i,'Ampoule','Ampoule'],[/\b(?:vials?)\b/i,'Vial','Vial'],[/\b(?:bottles?)\b/i,'Bottle','Bottle'],[/\b(?:packets?|packs?)\b/i,'Packet','Packet']];
 const found=patterns.find(([pattern])=>pattern.test(text));
 const strength=text.match(/\b\d+(?:\.\d+)?\s*(?:mcg|mg|g|iu)(?:\s*\/\s*\d*(?:\.\d+)?\s*(?:ml|g))?\b/i)?.[0]||'';
 return {form:found?.[1]||'',unit:found?.[2]||'Unit',strength};
}
export function normalizeUnit(value:string){return sellingUnits.find(u=>u.toLowerCase()===value.trim().toLowerCase())||detectMedicineDetails(value).unit;}
export function adjustedStock(stock:number,amount:number){const next=stock+amount;if(!Number.isSafeInteger(next)||next<0||next>100000000)throw new Error('Stock must stay between 0 and 100,000,000 units.');return next;}
