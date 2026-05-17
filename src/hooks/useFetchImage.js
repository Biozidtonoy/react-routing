import { useState, useEffect } from "react";

function useFetchImage() {
    const [imgUrl, setImgUrl] = useState(null);
    const [error,setError] = useState(null);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
      const getImgUrl = async () =>{
        try {
          const response = await fetch("https://picsum.photos/v2/list", {
            headers: {
              "User-Agent": "react-routing",
            },
          });

          if(response.status >=400){
            throw new Error("Server Error");
          }

          const data = await response.json();
          setImgUrl(data[0].download_url);
        } catch (error) {
          setError(error);
          
        }finally{
          setLoading(false);
        }
      };
      getImgUrl();
    },[]);

    return {imgUrl,error,loading}
}

export default useFetchImage;
