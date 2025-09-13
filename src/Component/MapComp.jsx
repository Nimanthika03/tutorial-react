function MapComp() {
    const data = [

        {title: "Open University", para: "Welcome to React!!!"},
        {title: "University of Colombo", para: "React is a JS library"},
        {title: "University of Kelaniya", para: "React makes UI easy"},
    ];
    return(
        <div>
            {data.map((value, i) => (
                <div className="card" key={i}>
                    <img src="https://upload.wikimedia.org/wikipedia/en/8/8e/Logo_ousl.jpg"
                    alt="OU Logo"
                    width={200}
                    />
                    <h1>Hello {value.title}</h1>
                    <p>{value.para}</p>
                </div>
            ))}
        </div>
    );
}