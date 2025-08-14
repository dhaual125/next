import UserClient from "./client";

export default async function IsrSwrCombo() {

    const res =  await fetch("https://jsonplaceholder.typicode.com/posts/1",
        {next: {revalidate: 10}}// This will revalidate the data every 10 seconds
    );

    const initialData = await res.json();

    return <UserClient initialData={initialData} />;
}