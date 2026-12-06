import {GetComponentCategory} from "./fetchData.mjs";
import {GetHardwareString} from "./hardware.mjs";
import { GetSoftwareString } from "./software.mjs";
import { GetPeoplewareString } from "./peopleware.mjs";




const hardwareUrl = "https://aejay22.github.io/wdd231/project/data/hardware-component.json";
const softwareUrl = "https://aejay22.github.io/wdd231/project/data/software-component.json";
const peoplewareUrl = "https://aejay22.github.io/wdd231/project/data/peopleware-component.json"

async function LoadFunction(){
    await GetComponentCategory(hardwareUrl, GetHardwareString);
    await GetComponentCategory(softwareUrl, GetSoftwareString);
    await GetComponentCategory(peoplewareUrl, GetPeoplewareString);
} 
LoadFunction();
