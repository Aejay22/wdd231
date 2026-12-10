import { PopulateBuild } from "./start-build.mjs";
import { GetComponentCategory } from "./fetchData.mjs";

let pcComponentUrl = "./data/pc-components.json";
let pcRecommendationUrl = "../project/data/pc-recomendation.json";

GetComponentCategory(pcComponentUrl, PopulateBuild, pcRecommendationUrl);