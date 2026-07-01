import AsyncStorage from "@react-native-async-storage/async-storage";
import Parse from "parse/react-native";

Parse.setAsyncStorage(AsyncStorage);

Parse.initialize("Iu2x0oF8MgSvnbOOZAutY9681Me0WYtkMj5X1JBL", "UU2cggUOQ4KDQcYkFw3PmfuQChvFk33AZGydiIar");

Parse.serverURL = "https://parseapi.back4app.com";

export default Parse;
