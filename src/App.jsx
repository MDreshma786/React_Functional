import ButtonComponent from "./components/button/button";
import 
{
Heading1,
Heading2,
Heading3,
Heading4,
Heading5,
Heading6
} from "./components/Heading/heading";
import {Picture} from "./components/image/Image";
import { ListOrdered,ListUnordered} from "./components/List/list";
import Card from "./components/card/Card";
const User=()=>{
  return (
    <div>
      <ListOrdered/>
      <ListUnordered/>
      <Picture/>
      <h1>U want to click</h1>
      <Heading1/>
      <Picture/>
      <h1>Then click me <ButtonComponent /></h1>
      <Heading2/>
      <Picture/>
      <h1>Then click me    <ButtonComponent /></h1>
      <Heading3/>
      <Picture/>
      <h2>Dont click me  <ButtonComponent /></h2>
      <Picture/>
      <Heading4/>
      <h3>Click me <ButtonComponent /></h3>
      <Heading5/>
      <h1>Click me as button <ButtonComponent /></h1>
      <Heading6/>
    </div>
  )
}
export default User