import {GetComponentCategory} from "./fetchData.mjs";
import {GetHardwareString} from "./hardware.mjs";
import { GetSoftwareString } from "./software.mjs";




const hardwareUrl = "https://aejay22.github.io/wdd231/project/data/hardware-component.json";
const softwareUrl = "https://aejay22.github.io/wdd231/project/data/software-component.json";


GetComponentCategory(hardwareUrl, GetHardwareString);
GetComponentCategory(softwareUrl, GetSoftwareString);

