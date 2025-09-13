function Card(props) {
    return(
        <div>
            <div className="card">
                <img src="https://upload.wikimedia.org/wikipedia/en/8/8e/Logo_ousl.jpg" 
                alt="OU Logo"
                width={200} 
                />
                <h1>Hello {props.uni}</h1>
                <p>{props.para}</p>
            </div>
        </div>
    );
}

export default Card;