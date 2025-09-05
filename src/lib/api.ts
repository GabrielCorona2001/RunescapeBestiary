export async function fetchMonsters() {

    const res = await fetch("http://services.runescape.com/m=itemdb_rs/bestiary/bestiaryNames.json?letter=A")
    const data = await res.json()
    return data
}

export async function fetchMonster(id: number) {

    try {
        const res = await fetch("https://secure.runescape.com/m=itemdb_rs/bestiary/beastData.json?beastid=" + id)
        if (!res.ok) {
            throw new Error("Failed to fetch monster data")
        }

        if (res.body === null) {
            throw new Error("Response body is null")
        }
        const data = await res.json()
        return data
    } catch (error) {
        throw error
    }

  

}