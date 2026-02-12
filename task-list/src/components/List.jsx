import { Item } from './Item';

export const List = ({tasks}) => {
    return (
        <ul>
            {tasks.map(item => <Item key={item.id} {...item}/>)}
        </ul>
    )
}