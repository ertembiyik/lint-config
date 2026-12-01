import Combine // ✗

final class Feed {
    let subject = PassthroughSubject<Int, Never>() // ✗
    var bag: Set<AnyCancellable> = [] // ✗
}
