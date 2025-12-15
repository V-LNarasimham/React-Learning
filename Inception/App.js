 let heading = React.createElement(
    "div",
    {id:"parent_div",abc:"xyz"},
    React.createElement(
        "div",
        {id:"child_div"},
        [
            React.createElement(
            "h1",
            {id:"heading"},
            "This is inner h1 tag from React"
        ),
             React.createElement(
            "h2",
            {id:"heading"},
            "This is inner h2 tag from React"
        )
        ]
    )
);
        let root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(heading);