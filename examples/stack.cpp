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
    vector<int> a{8,3,7,2,6,4,9,1};
    stack<int> s;
    for(int x:a) s.push(x);
    while(!s.empty()){
        cout << s.top() << ' ';
        s.pop();
    }
}
