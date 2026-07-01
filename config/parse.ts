import AsyncStorage from "@react-native-async-storage/async-storage";
import Parse from "parse/react-native";

Parse.setAsyncStorage(AsyncStorage);

Parse.initialize("PARSE_APP_ID", "PARSE_JS_KEY");

Parse.serverURL = "https://parseapi.back4app.com";

export default Parse;
