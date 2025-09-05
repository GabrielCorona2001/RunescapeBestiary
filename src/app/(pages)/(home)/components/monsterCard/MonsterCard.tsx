import Image from "next/image";
import Link from "next/link";
import { fetchMonster } from "@/lib/api";

interface MonsterCardProps {
    id: number;
}

interface Monster {
    id: number;
    name: string;
    description: string;
    members: boolean;
    level: number;
}

export default async function MonsterCard({ id }: MonsterCardProps) {

    let monster: Monster | null = null;
    try {
        monster = await fetchMonster(id);
    } catch (error) {
        console.warn(`Failed to fetch monster with id ${id}:`, error); 
    }
    const imageUrl = "https://placehold.co/40x40?text=Icon+1";


    if (!monster) {
        return null;
    }
    return (
        <Link href={`/monster/${id}`}>
            <div>
                <Image
                    src={imageUrl}
                    alt={monster.name || "Monster Placeholder"}
                    width={200}
                    height={200}
                    unoptimized
                />
                <p>{monster.name}</p>
                <p>{monster.description}</p>
                <p>{monster.members ? "Members" : "Free"}</p>
                <p>{monster.level}</p>
            </div>
        </Link>
    );
}