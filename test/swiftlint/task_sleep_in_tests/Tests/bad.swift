func waits() async throws {
    try await Task.sleep(for: .seconds(1)) // ✗
    await Task.yield() // ✗
    try await ContinuousClock().sleep(for: .milliseconds(10)) // ✗
}
