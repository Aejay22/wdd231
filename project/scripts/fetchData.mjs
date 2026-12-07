export async function GetComponentCategory(url, getHardwareString, url2 = "", url3="", url4="") {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Response failed with status ${response.status}`);
        }

        const data = await response.json();
        let data2 = null;
        if (url2) {
            const response2 = await fetch(url2);
            if (!response2.ok) {
                throw new Error(`Response failed with status ${response2.status}`);
            }
            data2 = await response2.json();
        }

        let data3= null;

        if(url3){
            const response3 = await fetch(url3);
            if(!response3.ok){
                throw new Error(`Response failed with status ${response3.status}`);
            }
            data3= await response3.json();
        }
        let data4 = "";

        if(url4){
            const response4 = await fetch(url4);
            if(!response4.ok){
                throw new Error(`Response failed with status ${response4.status}`);
            }
            data4= await response4.json();
        }

        return getHardwareString(data, data2, data3, data4);
    } catch (error) {
        console.error(error);
    }
}