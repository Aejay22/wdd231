import {GetComponentCategory} from "./fetchData.mjs";
import {GetComponentString} from "./component.mjs";




const hardwareUrl = "https://aejay22.github.io/wdd231/project/data/hardware-component.json";
const softwareUrl = "https://aejay22.github.io/wdd231/project/data/software-component.json";


GetComponentCategory(hardwareUrl, GetComponentString);
GetComponentCategory(softwareUrl, GetComponentString);
