func total(of values: [Int]) async -> Int { // ✗
    values.reduce(0, +)
}
