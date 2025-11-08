import Card from "../components/Card";
import styles from "./Countries.module.css";
import {useState,useEffect} from "react";

const API_ENDPOINT= "https://xcountries-backend.labs.crio.do/all";
export default function Countries(){
    
    
    const [country,setCountry] = useState([]);
    console.log({country});
    useEffect(()=>{
        const fetchData= async()=>{
            try{
            const response=await fetch(API_ENDPOINT);
            const jsonResponse=await response.json();
            setCountry(jsonResponse);
            } 
            catch(error){
            console.error("Error fetching data:",error);
            }
        };
        fetchData();
    },[]);
    return(
         <>
         <div  className = {styles.countries}>
        {country.map(({name, flag, abbr})=>(
      <Card key={abbr} name={name} flag={flag} abbr={abbr}/>
      ))}
      </div>
        </>
    );


}