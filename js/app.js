class CartesCompare {

    static initialize()
    {
        // REGISTER ELEMENTS
        CartesCompare.map_canvas = document.getElementById("map_canvas");
        CartesCompare.map_container = document.getElementById("map_container");
        CartesCompare.zoom_container = document.getElementById("zoom_container");
        CartesCompare.layer_range = document.getElementById("layer_range");
        CartesCompare.layer_show_roads = document.getElementById("layer_show_roads");
        CartesCompare.map_layer_roads = document.getElementById("map_layer_roads");

        // EVENTS
        CartesCompare.map_canvas.onwheel     = CartesCompare.onwheel;
        CartesCompare.map_canvas.onmousedown = CartesCompare.onmousedown;
        CartesCompare.map_canvas.onmousemove = CartesCompare.onmousemove;
        // CartesCompare.layer_range.onchange    = CartesCompare.onslidervaluechange;
        CartesCompare.layer_show_roads.onchange = CartesCompare.onswitchroads;
        
        window.onmouseup = CartesCompare.onmouseup;

        // INIT PROPERTIES
        CartesCompare.zoom_container.style.setProperty("--zoom", 1)
        CartesCompare.map_container.style.setProperty("--posX", 0)
        CartesCompare.map_container.style.setProperty("--posY", 0)

        setInterval(CartesCompare.onslidervaluechange, 20)

        console.log("boop")
    }

    // CONSTANTS
    static layerCount = 5;

    // HTML ELEMENTS
    static map_container;
    static map_canvas;
    static zoom_container;
    static layer_range;
    static layer_show_roads;
    static map_layer_roads;

    // VARIABLES
    static dragging = false;
    static moveThrottle = 0;

    static onswitchroads(event)
    {
        var value = layer_show_roads.checked;
        
        CartesCompare.map_layer_roads.style.setProperty("display", value ? "inline": "none");
    }

    static getOpacity(sliderValue, targetLayer, layerCount)
    {
        var interval = 100 / (layerCount - 1);
        var targetValue = targetLayer * interval;

        return Math.max(0, Math.min(100, 100 - Math.abs(targetValue - sliderValue) * 3));
    }

    static onslidervaluechange(event)
    {
        var sliderValue = CartesCompare.layer_range.value;

        for (let index = 0; index < CartesCompare.layerCount; index++) {
            const elementID = "map_layer_" + index;
            
            const element = document.getElementById(elementID);

            if(element == undefined)
                continue;

            element.style.setProperty("opacity",CartesCompare.getOpacity(sliderValue, index, CartesCompare.layerCount) + "%");
        }
    }

    static onmousemove (event)
    {
        if(!CartesCompare.dragging)
            return;

        CartesCompare.moveThrottle = (CartesCompare.moveThrottle + 1) % 5;

        if(CartesCompare.moveThrottle != 0)
            return;

        var actualZoom = parseFloat(CartesCompare.zoom_container.style.getPropertyValue("--zoom"));

        
        var moveX = event.movementX;
        var moveY = event.movementY;

        var posX = parseFloat(CartesCompare.map_container.style.getPropertyValue("--posX"));
        var posY = parseFloat(CartesCompare.map_container.style.getPropertyValue("--posY"));
        var newposX = posX + moveX / actualZoom * 5;
        var newposY = posY + moveY / actualZoom * 5;

        CartesCompare.map_container.style.setProperty("--posX", newposX + "px");
        CartesCompare.map_container.style.setProperty("--posY", newposY + "px");
    }

    static onmousedown (event)
    {   
        CartesCompare.dragging = true;
        console.log("dragging");
    }
    static onmouseup (event)
    {   
        CartesCompare.dragging = false;
        console.log("stop dragging");
    }

    static onwheel (event) {

        var delta = event.deltaY;

        var actualZoom = parseFloat(CartesCompare.zoom_container.style.getPropertyValue("--zoom"));

        var newZoom = Math.max(1, Math.min(actualZoom + delta * -0.002, 4));
        CartesCompare.zoom_container.style.setProperty("--zoom",newZoom );

    }

}