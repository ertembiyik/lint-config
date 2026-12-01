func load() throws {}

func start() {
    Task { // ✗
        try load()
    }
}
