
export function GetHardwareString(data) {
    console.log(data);
    data.hardwareCategories.forEach(item => {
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

        let examples = document.createElement("h4");
        examples.textContent = `Component of ${item.name}`;

        article.appendChild(name);
        article.appendChild(subtitle);
        article.appendChild(description);
        article.appendChild(importanceSubtitle);
        article.appendChild(importanceUl);
        article.appendChild(examples);



        item.components.forEach(component=>{
            let componentDiv = document.createElement("div");

            let componentName = document.createElement("h4");
            componentName.textContent = component.name;
            componentDiv.id = component.id;

            let overview = document.createElement("p");
            overview.textContent = component.overview;

            let howItWorks = document.createElement("p");
            howItWorks.textContent = component.howItWorks;

            let example = document.createElement("p");

            example.textContent = `Examples of ${component.name}:`
            component.examples.forEach((item, index)=>{
                let span = document.createElement("span");
                
                span.textContent = index === component.examples.length-1 ? ` ${item}.`: ` ${item},`;
                example.appendChild(span);
            });


            let typesHeading = document.createElement("h5");
            typesHeading.textContent = `Types of ${component.name}`;


            let typeUl = document.createElement("ul");
            component.types.forEach(type=>{
                let typeLi =document.createElement("li");

                let typeOfComponent = document.createElement("p");
                

                typeOfComponent.innerHTML = `<strong>${type.name}</strong>: ${type.description}`;

                typeLi.appendChild(typeOfComponent);
                typeUl.appendChild(typeLi);
            });
            
            let functionHeading = document.createElement("h5");
            functionHeading.textContent = `Functions of ${component.name}`;

            let functionOl = document.createElement("ol");
            component.functions.forEach(_function=>{
                let functionLi = document.createElement("li");
                functionLi.textContent = _function;
                functionOl.appendChild(functionLi);
            });

            let advantagesHeading = document.createElement("h5");
            advantagesHeading.textContent = `Advantages of ${component.name}`;

            let advantagesOl = document.createElement("ol");
            component.advantages.forEach(_function=>{
                let functionLi = document.createElement("li");
                functionLi.textContent = _function;
                advantagesOl.appendChild(functionLi);
            });

            let disadvantagesHeading = document.createElement("h5");
            disadvantagesHeading.textContent = `Limitations of ${component.name}`;

            let disadvantagesOl = document.createElement("ol");
            component.limitations.forEach(_function=>{
                let functionLi = document.createElement("li");
                functionLi.textContent = _function;
                disadvantagesOl.appendChild(functionLi);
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
            componentDiv.appendChild(howItWorks);
            componentDiv.appendChild(example);
            componentDiv.appendChild(typesHeading);
            componentDiv.appendChild(typeUl);
            componentDiv.appendChild(functionHeading);
            componentDiv.appendChild(functionOl);
            componentDiv.appendChild(advantagesHeading);
            componentDiv.appendChild(advantagesOl);
            componentDiv.appendChild(disadvantagesHeading);
            componentDiv.appendChild(disadvantagesOl);
            componentDiv.appendChild(applicationHeading);
            componentDiv.appendChild(applicationOl);

            article.appendChild(componentDiv);
        });

        

        let gfh = document.querySelector(".hardware");
        gfh.appendChild(article);

    });
}





// GetHardwareCategory(hardwareUrl, GetHardwareString);