import Image from "next/image";
import Link from 'next/link';



export default function MonsterCard() {


    const imageUrl ="https://placehold.co/40x40"

    return (

        <Link href="/monster/1">
            <div>
                <Image

                    src={imageUrl}
                    alt="Monster Placeholder"
                    width={200}
                    height={200}
                    unoptimized

                />


                <p>Name</p>
                <p>Description</p>
                <p>Members</p>
                <p>Level</p>

            </div>

        </Link>
    )


}