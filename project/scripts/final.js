import {GetComponentCategory} from "./fetchData.mjs";
import { GetAndPopulateFinal } from "./final.mjs";

let componentUrl = "https://aejay22.github.io/wdd231/project/data/pc-components.json";

GetComponentCategory(componentUrl, GetAndPopulateFinal);