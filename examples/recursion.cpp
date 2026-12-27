#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    function<int(int)> fact = [&](int n){
        return n==0 ? 1 : n*fact(n-1);
    };
    cout << fact(6);
}
