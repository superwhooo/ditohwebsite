import Fan from "./Objects/Fan";
import Lamp from "./Objects/Lamp";
import Frame from "./Objects/Frame";
import Books from "./Objects/Books";
import Notebook from "./Objects/Notebook";
import Clipboard from "./Objects/Clipboard";
import Mug from "./Objects/Mug";
import PencilCup from "./Objects/PencilCup";
import StickyNote from "./Objects/StickyNote";

export interface ArtworkDefinition {

    id:string;

    name:string;

    category:string;

    component:any;

    bounds:{

        width:number;

        height:number;

    };

}

export const ArtworkRegistry:ArtworkDefinition[] = [

    {

        id:"fan",

        name:"Fan",

        category:"Furniture",

        component:Fan,

        bounds:{

            width:140,

            height:220,

        }

    },

    {

        id:"lamp",

        name:"Lamp",

        category:"Furniture",

        component:Lamp,

        bounds:{

            width:180,

            height:260,

        }

    },

    {

        id:"frame",

        name:"Frame",

        category:"Decor",

        component:Frame,

        bounds:{

            width:370,

            height:470,

        }

    },

    {

        id:"books",

        name:"Books",

        category:"Desk",

        component:Books,

        bounds:{

            width:150,

            height:90,

        }

    },

    {

        id:"notebook",

        name:"Notebook",

        category:"Desk",

        component:Notebook,

        bounds:{

            width:180,

            height:120,

        }

    },

    {

        id:"clipboard",

        name:"Clipboard",

        category:"Desk",

        component:Clipboard,

        bounds:{

            width:160,

            height:220,

        }

    },

    {

        id:"mug",

        name:"Coffee Mug",

        category:"Desk",

        component:Mug,

        bounds:{

            width:90,

            height:90,

        }

    },

    {

        id:"pencilcup",

        name:"Pencil Cup",

        category:"Desk",

        component:PencilCup,

        bounds:{

            width:100,

            height:160,

        }

    },

    {

        id:"stickynote",

        name:"Sticky Note",

        category:"Paper",

        component:StickyNote,

        bounds:{

            width:90,

            height:90,

        }

    }

];