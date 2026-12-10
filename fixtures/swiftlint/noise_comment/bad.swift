import Foundation

// Holds the cached entries. // ✗
final class Cache {
    // TODO: evict old entries // ✗
    private var entries: [String: Int] = [:]

    func insert(_ key: String) {
        // increment the counter // ✗
        entries[key, default: 0] += 1 // add one // ✗
        let url = "https://example.com" // the host // ✗
        _ = url
    }

    // see https://example.com/cache // ✗
    func evict() {}

    // SAFETY: // ✗
    func flush() {}

    // Safety: lowercase tags don't count. // ✗
    func reset() {}

    /* removed the old cache // ✗
     */
    func clear() {}

    // swiftlint:disable:next async_after_delay // ✗
    let site = URL(string: "https://example.com")
}
