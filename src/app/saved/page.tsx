import {Catalog} from "../Shop";
export const metadata={title:"Saved pieces | Premier Furniture",robots:{index:false}};
export default function Saved(){return <main id="main-content" className="pf pf-wrap"><section><h1>Saved pieces</h1><p>Favorites stay in this browser. Ask about the whole list below.</p><Catalog saved/></section></main>}