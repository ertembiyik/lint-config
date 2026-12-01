func total(of values: [Int]) -> Int {
    values.reduce(0, +)
}

func fetch(loader: () async -> Int) async -> Int {
    await loader()
}
