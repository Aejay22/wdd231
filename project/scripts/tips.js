import {GetComponentCategory} from "./fetchData.mjs";
import {GetTipsString} from "./tips.mjs";

const tipsUrl = "https://aejay22.github.io/wdd231/project/data/hardware-tips.json";

GetComponentCategory(tipsUrl, GetTipsString);