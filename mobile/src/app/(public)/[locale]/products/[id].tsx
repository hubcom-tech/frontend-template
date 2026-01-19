import { ROUTER_NAME } from "@/lib/router-name";
import { Redirect } from "expo-router";

export default function Index() {
    return <Redirect href={ROUTER_NAME.PUBLIC.PRODUCT_DETAIL} />
}