import {GetComponentCategory} from "./fetchData.mjs";
import { GetAndPopulateFinal } from "./final.mjs";

let componentUrl = "./data/pc-components.json";

GetComponentCategory(componentUrl, GetAndPopulateFinal);