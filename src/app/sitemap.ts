import {categories} from "@/data/categories";
import {brands,items,stores,slugify} from "@/data/showroom";
export default function sitemap(){
 return ["",...categories.map(c=>"categories/"+c.slug),...brands.map(b=>"brands/"+slugify(b)),...items.map(i=>"pieces/"+i.slug),...stores.map(s=>"visit/"+slugify(s.shortName))].map(path=>({url:"https://www.premier.furniture/"+path}));
}