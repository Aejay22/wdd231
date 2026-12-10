import {GetComponentCategory} from "./fetchData.mjs";
import {GetHardwareString} from "./hardware.mjs";
import { GetSoftwareString } from "./software.mjs";
import { GetPeoplewareString } from "./peopleware.mjs";




const hardwareUrl = "./data/hardware-component.json";
const softwareUrl = "./data/software-component.json";
const peoplewareUrl = "./data/peopleware-component.json"

async function LoadFunction(){
    await GetComponentCategory(hardwareUrl, GetHardwareString);
    await GetComponentCategory(softwareUrl, GetSoftwareString);
    await GetComponentCategory(peoplewareUrl, GetPeoplewareString);
} 
LoadFunction();
