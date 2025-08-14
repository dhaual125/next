
export default async function ISpage () {

    const res =  await fetch("https://jsonplaceholder.typicode.com/posts/1",
        {next: {revalidate: 10}}// This will revalidate the data every 10 seconds
    );
    const data = await res.json();
    console.log(data);
    return (
        <>
        <ul>
            <li>
                <h2>{data.title}</h2>
                <p>{data.body}</p>
            </li>

        </ul>
      
        </>
    )
}