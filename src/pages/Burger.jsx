import useFetchImage from "../hooks/useFetchImage";

function Burger() {
    const {imgUrl ,error, loading} = useFetchImage();

    if(loading) return <p>loading....</p>;
    if(error) return <p>Something went Wrong</p>;
    
  return (
    <>
    <h1>Burger Page</h1>
    <img src={imgUrl} alt="laptop"/>
    </>
  );
}

export default Burger;