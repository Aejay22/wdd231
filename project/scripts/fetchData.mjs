export async function GetComponentCategory(url, getHardwareString, url2 = "", url3 = "", url4 = "") {
    try {
        const urls = [url, url2, url3, url4];

        const data = await Promise.all(
            urls.map(async (currentUrl, index) => {
                if (!currentUrl) {
                    return index === 3 ? "" : null;
                }

                const response = await fetch(currentUrl);

                if (!response.ok) {
                    throw new Error(`Response failed with status ${response.status}`);
                }

                return await response.json();
            })
        );

        return getHardwareString(data[0], data[1], data[2], data[3]);

    } catch (error) {
        console.error(error);
    }
}