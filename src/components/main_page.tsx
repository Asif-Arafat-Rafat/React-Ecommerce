import {Sidebar} from "./sidebar";
import {ItemList} from "./items";
export function MainPage() {
    return (
        <>
            <div className="flex">
                {/* <Sidebar /> */}
                <ItemList />
            </div>
        </>
    );
}