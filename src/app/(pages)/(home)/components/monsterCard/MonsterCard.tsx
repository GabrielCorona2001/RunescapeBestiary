import Image from "next/image";
import Link from 'next/link';



export default function MonsterCard() {


    return (

        <Link href="/monster/1">
            <div>
                <Image

                    src="/monster-placeholder.png"
                    alt="Monster Placeholder"
                    width={200}
                    height={200}
                />


                <p>Name</p>
                <p>Description</p>
                <p>Members</p>
                <p>Level</p>

            </div>

        </Link>
    )


}