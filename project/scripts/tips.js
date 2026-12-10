import {GetComponentCategory} from "./fetchData.mjs";
import {GetTipsString} from "./tips.mjs";

const tipsUrl = "./data/hardware-tips.json";

GetComponentCategory(tipsUrl, GetTipsString);