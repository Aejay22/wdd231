import { PopulateBuildPc } from "./build-pc.mjs";
import { PopulatePurposePc } from "./pc-purpose.mjs";
import {GetComponentCategory} from "./fetchData.mjs";


let purposeUrl = "https://aejay22.github.io/wdd231/project/data/pc-recomendation.json";
let budgetUrl = "https://aejay22.github.io/wdd231/project/data/pc-budget.json";
let componentsUrl = "https://aejay22.github.io/wdd231/project/data/pc-components.json";
let realPurposeUrl = "https://aejay22.github.io/wdd231/project/data/pc-purpose.json";




GetComponentCategory(purposeUrl, PopulatePurposePc, budgetUrl, componentsUrl, realPurposeUrl);