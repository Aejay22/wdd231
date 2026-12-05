export const GetSoftwareString = (data)=>{
    console.log(data);
    data.softwareCategories.forEach(item=>{
        let article = document.createElement("article");
        article.id = item.id;

        let name = document.createElement("h3");
        name.textContent = item.name;

        let subtitle = document.createElement('h4');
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
            let componentName = document.createElement("h5");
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

            componentDiv.appendChild(componentName);
            componentDiv.appendChild(overview);
            componentDiv.appendChild(howItWorks);
            componentDiv.appendChild(example);
            
            if(component.types){
                let typesHeading = document.createElement("h5");
                typesHeading.textContent = `Types of ${component.name}`;

                let typeUl = document.createElement("ul");
                component.types.forEach(type=>{
                    let typeLi =document.createElement("li");
                    let typeOfComponent = document.createElement("p");
                    typeOfComponent.innerHTML = `<strong>${type.name}</strong>: ${type.description}`;


                    
                    typeLi.appendChild(typeOfComponent);
                    

                    if(type.examples){
                        let _example = document.createElement("p");
                        _example.textContent = `Example includes`;
                        type.examples.forEach((example, index)=>{
                            let span = document.createElement("span");
                
                            span.textContent = index === component.examples.length-1 ? ` ${example}.`: ` ${example},`;
                            _example.appendChild(span);
                         });
                         typeLi.appendChild(_example);
                         
                    }
                    typeLi.appendChild(typeOfComponent);
                    typeUl.appendChild(typeLi);
                });
                componentDiv.appendChild(typesHeading);
                componentDiv.appendChild(typeUl);
            }

            let functionHeading = document.createElement("h5");
            functionHeading.textContent = `Functions of ${component.name}`;

            let functionOl = document.createElement("ol");
            component.functions.forEach(_function=>{
                let functionLi = document.createElement("li");
                functionLi.textContent = _function;
                functionOl.appendChild(functionLi);
            });


            let applicationHeading = document.createElement("h5");
            applicationHeading.textContent = `Functions of ${component.name}`;

            let applicationOl = document.createElement("ol");
            component.applications.forEach(_function=>{
                let functionLi = document.createElement("li");
                functionLi.textContent = _function;
                applicationOl.appendChild(functionLi);
            });

            
            
            
            componentDiv.appendChild(functionHeading);
            componentDiv.appendChild(functionOl);
            componentDiv.appendChild(applicationHeading);
            componentDiv.appendChild(applicationOl);

            article.appendChild(componentDiv);





        });

        let gfh = document.querySelector(".hardware");
        gfh.appendChild(article);
    });
}