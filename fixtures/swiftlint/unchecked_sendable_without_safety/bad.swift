final class Cache: @unchecked Sendable {} // ✗

// Holds images.
final class ImageCache: @unchecked Sendable {} // ✗

final class Store: @unchecked Sendable { // SAFETY without a colon // ✗
}

let marker = "// SAFETY: a string, not a comment"
final class Marked: @unchecked Sendable {} // ✗

// SAFETY:
final class Empty: @unchecked Sendable {} // ✗

// SAFETY: a blank line separates this comment from the declaration.

final class Detached: @unchecked Sendable {} // ✗

// SAFETY: covers only the next declaration.
final class First: @unchecked Sendable {}
final class Second: @unchecked Sendable {} // ✗
