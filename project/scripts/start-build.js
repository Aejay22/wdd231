import { PopulateBuild } from "./start-build.mjs";
import { GetComponentCategory } from "./fetchData.mjs";

let pcComponentUrl = "https://aejay22.github.io/wdd231/project/data/pc-components.json";
let pcRecommendationUrl = "https://aejay22.github.io/wdd231/project/data/pc-recomendation.json";

GetComponentCategory(pcComponentUrl, PopulateBuild, pcRecommendationUrl);