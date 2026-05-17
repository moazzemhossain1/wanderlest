
export const getDataDetiles=async(id)=>{
    const res=await fetch(`${NEXT_PUBLIC_SERVER_UR}/destinations/${id}`)
    const data =await res.json();
    return data;
}