func load() throws {}

func start() {
    Task {
        do {
            try load()
        } catch {
            report(error)
        }
    }
}

func report(_ error: any Error) {}
