import { PopulatePurposePc } from "./pc-purpose.mjs";
import {GetComponentCategory} from "./fetchData.mjs";


let purposeUrl = "./data/pc-recomendation.json";
let budgetUrl = "./data/pc-budget.json";
let componentsUrl = "./data/pc-components.json";
let realPurposeUrl = "./data/pc-purpose.json";




GetComponentCategory(purposeUrl, PopulatePurposePc, budgetUrl, componentsUrl, realPurposeUrl);