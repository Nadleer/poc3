from app import add

def test_add_positive():
    assert add(2, 3) == 5
    assert add(10, 20) == 30

def test_add_negative():
    assert add(-2, -3) == -5
    assert add(-1, -10) == -11

def test_add_zero():
    assert add(0, 0) == 0
    assert add(5, 0) == 5
    assert add(0, -5) == -5

def test_add_mixed():
    assert add(5, -3) == 2
    assert add(-5, 3) == -2

if __name__ == "__main__":
    test_add_positive()
    test_add_negative()
    test_add_zero()
    test_add_mixed()
    print("All tests passed successfully!")
