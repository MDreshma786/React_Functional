import { Heading1 } from "../components/Heading/heading";
import { Picture } from "../components/image/Image";
import {ListOrdered,ListUnordered} from "../components/List/list";
import ButtonComponent from "../button/button";
export const Card=()=>{
    return (
        <div>
        <Heading1/>
        <Picture/>
        <ListOrdered/>
        <ButtonComponent/>
        </div>

    )
}