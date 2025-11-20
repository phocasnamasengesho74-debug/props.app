import { useEffect, useState } from "react";
function CountriesList() {
    const [countries, setCountries] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all")
            .then(res => res.json())
            .then(data => {
                setCountries(data)
                console.error(err)
                setLoading(false)
            })
    }, [])
if(loading){
    return <h1>Loading countries....</h1>

}
return(
    <div>


<div>
            {countries.map(country => (
                <p key={country.cca3}>{country.name?.common}</p>
            ))}
        </div>

    </div>
)




}
export default CountriesList;

