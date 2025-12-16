function Cars(){

    const car1 = "BMW";
    const car2 = "BENZ";
    const car3 = "DUCATI";
    const car4 = "ODdI";

    return(

        <ul>
            <h3><b><i>This are Fav Cars : </i></b></h3>
            <li>Ambasstor</li>
            <li>{car1}</li>
            <li>{car2}</li>
            <li>{car3}</li>
            <li>{car4.toUpperCase()}</li>
        </ul>
    );
}

export default Cars