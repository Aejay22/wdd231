export async function GetTipsString(data){
    console.log(data);
    let section = document.createElement("section");
    data.hardwareTips.forEach(hardtip => {
        let article = document.createElement("article");
        article.id = hardtip.id;
        let name = document.createElement("h2");
        name.textContent = hardtip.name;

        let description = document.createElement("p");
        description.textContent = hardtip.description;

        article.appendChild(name);
        article.appendChild(description);

        
        if(hardtip.id != "computer-tips-shortcuts"){

            let table = document.createElement("table");
            let thead = document.createElement("thead");
            let rowHead = document.createElement("tr");

        
            rowHead.innerHTML = `<th>Title</th>
                                <th>Description</th>
                                <th>Importance</th>`;

            thead.appendChild(rowHead);
            
            let tbody = document.createElement("tbody");
            hardtip.tips.forEach(tip=>{
                
                let bodyRow = document.createElement("tr");
                bodyRow.innerHTML = `<th>${tip.title}</th>
                                    <td>${tip.description}</td>
                                    <td>${tip.importance}</td>`;
                tbody.appendChild(bodyRow);
                
            });

            table.appendChild(thead);
            table.appendChild(tbody);

            article.appendChild(table);

        }
        else{            
            let groupedTips = Object.groupBy(hardtip.tips, tip=>tip.group);
            Object.entries(groupedTips).forEach(([groupName, items])=>{
                let divContainer = document.createElement("div");
                divContainer.id = "computer-tips"


                let heading = document.createElement("h3");
                heading.textContent = groupName; 
                
                let table = document.createElement("table");

                let thead = document.createElement("thead");
                thead.innerHTML = `
                <tr>
                    <th>Shortcut</th>
                    <th>Title</th>
                    <th>Description</th>
                </tr>
                `;

                let tbody = document.createElement("tbody");
                items.forEach(item=>{
                    let row = document.createElement("tr");

                    row.innerHTML = `
                        <td>${item.shortcut}</td>
                        <td>${item.title}</td>
                        <td>${item.description}</td>
                    `;
                    tbody.appendChild(row);
                });
                table.appendChild(thead);
                table.appendChild(tbody);


                divContainer.appendChild(heading);
                divContainer.appendChild(table);

                article.appendChild(divContainer);





            });

        }
        section.appendChild(article);
    });

    document.querySelector("main").appendChild(section)
    

}