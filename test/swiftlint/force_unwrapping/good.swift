func name(of user: [String: String]) -> String {
    guard let name = user["name"] else {
        return ""
    }
    return name
}
