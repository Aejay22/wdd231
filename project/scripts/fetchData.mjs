export async function GetComponentCategory(url, getHardwareString) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Response failed with status ${response.status}`);
        }

        const data = await response.json();
        return getHardwareString(data);
    } catch (error) {
        console.error(error);
    }
}