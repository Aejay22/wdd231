export const GetPeoplewareString = (data)=>{
    console.log(data);
    data.peoplewareCategories.forEach(item => {
        let article = document.createElement("article");
        article.id = item.id

        let name = document.createElement("h3");
        name.textContent = item.name;

        let subtitle = document.createElement("h4");
        subtitle.textContent = item.subtitle;

        let description = document.createElement("p");
        description.textContent = item.description;

        let importanceSubtitle =document.createElement("h4");
        importanceSubtitle.textContent = `Importance of ${item.name}`;

        let importanceUl = document.createElement("ul");
        item.importance.forEach(important =>{
            let li = document.createElement("li");
            li.textContent = important;
            importanceUl.appendChild(li);
        });

        article.appendChild(name);
        article.appendChild(subtitle);
        article.appendChild(description);
        article.appendChild(importanceSubtitle);
        article.appendChild(importanceUl);

        item.components.forEach(component=>{
            let componentDiv = document.createElement("div");

            let componentName = document.createElement("h4");
            componentName.textContent = component.name;
            componentDiv.id = component.id;

            let overview = document.createElement("p");
            overview.textContent = component.overview;

            let importance = document.createElement("p");
            importance.textContent = component.importance;

            let responsibilitiesHeading = document.createElement("h5");
            responsibilitiesHeading.textContent = `${component.name} are responsible for:`;

            let responsibilitiesUl = document.createElement("ul");
            component.responsibilities.forEach(responsibility=>{
                let responsibilityLi =document.createElement("li");
                responsibilityLi.textContent = responsibility;
                responsibilitiesUl.appendChild(responsibilityLi);
            });

            let skillsHeading = document.createElement("h5");
            skillsHeading.textContent = `${component.name} possess the following skill:`;

            let skillsUl = document.createElement("ul");
            component.skills.forEach(skill=>{
                let skillLi =document.createElement("li");
                skillLi.textContent = skill;
                skillsUl.appendChild(skillLi);
            });

            let toolsHeading = document.createElement("h5");
            toolsHeading.textContent = `${component.name} use the following tools:`;

            let toolsUl = document.createElement("ul");
            component.tools.forEach(tool=>{
                let toolLi =document.createElement("li");
                toolLi.textContent = tool;
                toolsUl.appendChild(toolLi);
            });

            let applicationHeading = document.createElement("h5");
            applicationHeading.textContent = `Functions of ${component.name}`;

            let applicationOl = document.createElement("ol");
            component.applications.forEach(_function=>{
                let functionLi = document.createElement("li");
                functionLi.textContent = _function;
                applicationOl.appendChild(functionLi);
            });
            componentDiv.appendChild(componentName);
            componentDiv.appendChild(overview);
            componentDiv.appendChild(importance);
            componentDiv.appendChild(responsibilitiesHeading);
            componentDiv.appendChild(responsibilitiesUl);
            componentDiv.appendChild(skillsHeading);
            componentDiv.appendChild(skillsUl);
            componentDiv.appendChild(toolsHeading);
            componentDiv.appendChild(toolsUl);
            componentDiv.appendChild(applicationHeading);
            componentDiv.appendChild(applicationOl);

            article.appendChild(componentDiv);

        });


        let gfh = document.querySelector(".hardware");
        gfh.appendChild(article);
    });
}